import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2839 } from '../c28/c2839';
import { Component2840 } from '../c28/c2840';
import { Component2841 } from '../c28/c2841';

interface Item946<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode946 { Compact, Expanded, Hidden }

export interface Component946Props extends BaseProps {
  label?: string;
  initialMode?: Mode946;
  children?: ReactNode;
}

function computeItems946(seed: number, size: number): Item946[] {
  const items: Item946[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 357) % 997 });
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

export function Component946({ id, depth, className, onSelect, label = 'Component 946', initialMode = Mode946.Compact }: Component946Props) {
  const [mode, setMode] = useState<Mode946>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems946(357, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode946.Compact ? Mode946.Expanded : Mode946.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode946.Hidden) return null;

  return (
    <section className={classNames('component-946', className, mode === Mode946.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode946.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2839 id={id + '-2839'} depth={depth + 1} onSelect={onSelect} />
        <Component2840 id={id + '-2840'} depth={depth + 1} onSelect={onSelect} />
        <Component2841 id={id + '-2841'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
