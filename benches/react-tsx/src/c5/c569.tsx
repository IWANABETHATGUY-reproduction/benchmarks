import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1708 } from '../c17/c1708';
import { Component1709 } from '../c17/c1709';
import { Component1710 } from '../c17/c1710';

interface Item569<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode569 { Compact, Expanded, Hidden }

export interface Component569Props extends BaseProps {
  label?: string;
  initialMode?: Mode569;
  children?: ReactNode;
}

function computeItems569(seed: number, size: number): Item569[] {
  const items: Item569[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 247) % 997 });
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

export function Component569({ id, depth, className, onSelect, label = 'Component 569', initialMode = Mode569.Compact }: Component569Props) {
  const [mode, setMode] = useState<Mode569>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems569(247, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode569.Compact ? Mode569.Expanded : Mode569.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode569.Hidden) return null;

  return (
    <section className={classNames('component-569', className, mode === Mode569.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode569.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1708 id={id + '-1708'} depth={depth + 1} onSelect={onSelect} />
        <Component1709 id={id + '-1709'} depth={depth + 1} onSelect={onSelect} />
        <Component1710 id={id + '-1710'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
