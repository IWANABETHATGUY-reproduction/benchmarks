import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component718 } from '../c7/c718';
import { Component719 } from '../c7/c719';
import { Component720 } from '../c7/c720';

interface Item239<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode239 { Compact, Expanded, Hidden }

export interface Component239Props extends BaseProps {
  label?: string;
  initialMode?: Mode239;
  children?: ReactNode;
}

function computeItems239(seed: number, size: number): Item239[] {
  const items: Item239[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 684) % 997 });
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

export function Component239({ id, depth, className, onSelect, label = 'Component 239', initialMode = Mode239.Compact }: Component239Props) {
  const [mode, setMode] = useState<Mode239>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems239(684, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode239.Compact ? Mode239.Expanded : Mode239.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode239.Hidden) return null;

  return (
    <section className={classNames('component-239', className, mode === Mode239.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode239.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component718 id={id + '-718'} depth={depth + 1} onSelect={onSelect} />
        <Component719 id={id + '-719'} depth={depth + 1} onSelect={onSelect} />
        <Component720 id={id + '-720'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
