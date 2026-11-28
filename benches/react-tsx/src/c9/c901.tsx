import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2704 } from '../c27/c2704';
import { Component2705 } from '../c27/c2705';
import { Component2706 } from '../c27/c2706';

interface Item901<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode901 { Compact, Expanded, Hidden }

export interface Component901Props extends BaseProps {
  label?: string;
  initialMode?: Mode901;
  children?: ReactNode;
}

function computeItems901(seed: number, size: number): Item901[] {
  const items: Item901[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 1) % 997 });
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

export function Component901({ id, depth, className, onSelect, label = 'Component 901', initialMode = Mode901.Compact }: Component901Props) {
  const [mode, setMode] = useState<Mode901>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems901(1, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode901.Compact ? Mode901.Expanded : Mode901.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode901.Hidden) return null;

  return (
    <section className={classNames('component-901', className, mode === Mode901.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode901.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2704 id={id + '-2704'} depth={depth + 1} onSelect={onSelect} />
        <Component2705 id={id + '-2705'} depth={depth + 1} onSelect={onSelect} />
        <Component2706 id={id + '-2706'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
