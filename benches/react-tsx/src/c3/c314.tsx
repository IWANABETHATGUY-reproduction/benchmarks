import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component943 } from '../c9/c943';
import { Component944 } from '../c9/c944';
import { Component945 } from '../c9/c945';

interface Item314<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode314 { Compact, Expanded, Hidden }

export interface Component314Props extends BaseProps {
  label?: string;
  initialMode?: Mode314;
  children?: ReactNode;
}

function computeItems314(seed: number, size: number): Item314[] {
  const items: Item314[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 123) % 997 });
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

export function Component314({ id, depth, className, onSelect, label = 'Component 314', initialMode = Mode314.Compact }: Component314Props) {
  const [mode, setMode] = useState<Mode314>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems314(123, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode314.Compact ? Mode314.Expanded : Mode314.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode314.Hidden) return null;

  return (
    <section className={classNames('component-314', className, mode === Mode314.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode314.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component943 id={id + '-943'} depth={depth + 1} onSelect={onSelect} />
        <Component944 id={id + '-944'} depth={depth + 1} onSelect={onSelect} />
        <Component945 id={id + '-945'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
