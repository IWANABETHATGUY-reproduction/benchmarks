import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2194 } from '../c21/c2194';
import { Component2195 } from '../c21/c2195';
import { Component2196 } from '../c21/c2196';

interface Item731<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode731 { Compact, Expanded, Hidden }

export interface Component731Props extends BaseProps {
  label?: string;
  initialMode?: Mode731;
  children?: ReactNode;
}

function computeItems731(seed: number, size: number): Item731[] {
  const items: Item731[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 434) % 997 });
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

export function Component731({ id, depth, className, onSelect, label = 'Component 731', initialMode = Mode731.Compact }: Component731Props) {
  const [mode, setMode] = useState<Mode731>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems731(434, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode731.Compact ? Mode731.Expanded : Mode731.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode731.Hidden) return null;

  return (
    <section className={classNames('component-731', className, mode === Mode731.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode731.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2194 id={id + '-2194'} depth={depth + 1} onSelect={onSelect} />
        <Component2195 id={id + '-2195'} depth={depth + 1} onSelect={onSelect} />
        <Component2196 id={id + '-2196'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
