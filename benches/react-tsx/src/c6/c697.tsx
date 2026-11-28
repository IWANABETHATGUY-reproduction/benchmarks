import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component2092 } from '../c20/c2092';
import { Component2093 } from '../c20/c2093';
import { Component2094 } from '../c20/c2094';

interface Item697<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode697 { Compact, Expanded, Hidden }

export interface Component697Props extends BaseProps {
  label?: string;
  initialMode?: Mode697;
  children?: ReactNode;
}

function computeItems697(seed: number, size: number): Item697[] {
  const items: Item697[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 583) % 997 });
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

export function Component697({ id, depth, className, onSelect, label = 'Component 697', initialMode = Mode697.Compact }: Component697Props) {
  const [mode, setMode] = useState<Mode697>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems697(583, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode697.Compact ? Mode697.Expanded : Mode697.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode697.Hidden) return null;

  return (
    <section className={classNames('component-697', className, mode === Mode697.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode697.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component2092 id={id + '-2092'} depth={depth + 1} onSelect={onSelect} />
        <Component2093 id={id + '-2093'} depth={depth + 1} onSelect={onSelect} />
        <Component2094 id={id + '-2094'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
