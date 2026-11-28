import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component670 } from '../c6/c670';
import { Component671 } from '../c6/c671';
import { Component672 } from '../c6/c672';

interface Item223<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode223 { Compact, Expanded, Hidden }

export interface Component223Props extends BaseProps {
  label?: string;
  initialMode?: Mode223;
  children?: ReactNode;
}

function computeItems223(seed: number, size: number): Item223[] {
  const items: Item223[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 676) % 997 });
  }
  return items;
}

function statusLabel(status: Status): string {
  switch (status) {
    case Status.Idle: return 'Idle';
    case Status.Loading: return 'Loading…';
    case Status.Ready: return 'Ready';
    case Status.Error: return 'Error';
    default: return assertNever(status);
  }
}

export function Component223({ id, depth, className, onSelect, label = 'Component 223', initialMode = Mode223.Compact }: Component223Props) {
  const [mode, setMode] = useState<Mode223>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems223(676, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode223.Compact ? Mode223.Expanded : Mode223.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode223.Hidden) return null;

  return (
    <section className={classNames('component-223', className, mode === Mode223.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode223.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component670 id={id + '-670'} depth={depth + 1} onSelect={onSelect} />
        <Component671 id={id + '-671'} depth={depth + 1} onSelect={onSelect} />
        <Component672 id={id + '-672'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
