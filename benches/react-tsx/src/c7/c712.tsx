import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2137 } from '../c21/c2137';
import { Component2138 } from '../c21/c2138';
import { Component2139 } from '../c21/c2139';

interface Item712<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode712 { Compact, Expanded, Hidden }

export interface Component712Props extends BaseProps {
  label?: string;
  initialMode?: Mode712;
  children?: ReactNode;
}

function computeItems712(seed: number, size: number): Item712[] {
  const items: Item712[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 855) % 997 });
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

export function Component712({ id, depth, className, onSelect, label = 'Component 712', initialMode = Mode712.Compact }: Component712Props) {
  const [mode, setMode] = useState<Mode712>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems712(855, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode712.Compact ? Mode712.Expanded : Mode712.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode712.Hidden) return null;

  return (
    <section className={classNames('component-712', className, mode === Mode712.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode712.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2137 id={id + '-2137'} depth={depth + 1} onSelect={onSelect} />
        <Component2138 id={id + '-2138'} depth={depth + 1} onSelect={onSelect} />
        <Component2139 id={id + '-2139'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
