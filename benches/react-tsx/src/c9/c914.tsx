import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2743 } from '../c27/c2743';
import { Component2744 } from '../c27/c2744';
import { Component2745 } from '../c27/c2745';

interface Item914<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode914 { Compact, Expanded, Hidden }

export interface Component914Props extends BaseProps {
  label?: string;
  initialMode?: Mode914;
  children?: ReactNode;
}

function computeItems914(seed: number, size: number): Item914[] {
  const items: Item914[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 502) % 997 });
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

export function Component914({ id, depth, className, onSelect, label = 'Component 914', initialMode = Mode914.Compact }: Component914Props) {
  const [mode, setMode] = useState<Mode914>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems914(502, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode914.Compact ? Mode914.Expanded : Mode914.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode914.Hidden) return null;

  return (
    <section className={classNames('component-914', className, mode === Mode914.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode914.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2743 id={id + '-2743'} depth={depth + 1} onSelect={onSelect} />
        <Component2744 id={id + '-2744'} depth={depth + 1} onSelect={onSelect} />
        <Component2745 id={id + '-2745'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
