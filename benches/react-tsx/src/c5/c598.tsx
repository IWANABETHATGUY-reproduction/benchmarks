import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component1795 } from '../c17/c1795';
import { Component1796 } from '../c17/c1796';
import { Component1797 } from '../c17/c1797';

interface Item598<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode598 { Compact, Expanded, Hidden }

export interface Component598Props extends BaseProps {
  label?: string;
  initialMode?: Mode598;
  children?: ReactNode;
}

function computeItems598(seed: number, size: number): Item598[] {
  const items: Item598[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 22) % 997 });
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

export function Component598({ id, depth, className, onSelect, label = 'Component 598', initialMode = Mode598.Compact }: Component598Props) {
  const [mode, setMode] = useState<Mode598>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems598(22, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode598.Compact ? Mode598.Expanded : Mode598.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode598.Hidden) return null;

  return (
    <section className={classNames('component-598', className, mode === Mode598.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode598.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component1795 id={id + '-1795'} depth={depth + 1} onSelect={onSelect} />
        <Component1796 id={id + '-1796'} depth={depth + 1} onSelect={onSelect} />
        <Component1797 id={id + '-1797'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
