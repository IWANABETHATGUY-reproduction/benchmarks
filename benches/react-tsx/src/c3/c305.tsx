import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component916 } from '../c9/c916';
import { Component917 } from '../c9/c917';
import { Component918 } from '../c9/c918';

interface Item305<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode305 { Compact, Expanded, Hidden }

export interface Component305Props extends BaseProps {
  label?: string;
  initialMode?: Mode305;
  children?: ReactNode;
}

function computeItems305(seed: number, size: number): Item305[] {
  const items: Item305[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 384) % 997 });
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

export function Component305({ id, depth, className, onSelect, label = 'Component 305', initialMode = Mode305.Compact }: Component305Props) {
  const [mode, setMode] = useState<Mode305>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems305(384, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode305.Compact ? Mode305.Expanded : Mode305.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode305.Hidden) return null;

  return (
    <section className={classNames('component-305', className, mode === Mode305.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode305.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component916 id={id + '-916'} depth={depth + 1} onSelect={onSelect} />
        <Component917 id={id + '-917'} depth={depth + 1} onSelect={onSelect} />
        <Component918 id={id + '-918'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
