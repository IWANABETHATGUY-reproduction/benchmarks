import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component700 } from '../c7/c700';
import { Component701 } from '../c7/c701';
import { Component702 } from '../c7/c702';

interface Item233<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode233 { Compact, Expanded, Hidden }

export interface Component233Props extends BaseProps {
  label?: string;
  initialMode?: Mode233;
  children?: ReactNode;
}

function computeItems233(seed: number, size: number): Item233[] {
  const items: Item233[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 823) % 997 });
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

export function Component233({ id, depth, className, onSelect, label = 'Component 233', initialMode = Mode233.Compact }: Component233Props) {
  const [mode, setMode] = useState<Mode233>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems233(823, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode233.Compact ? Mode233.Expanded : Mode233.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode233.Hidden) return null;

  return (
    <section className={classNames('component-233', className, mode === Mode233.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode233.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component700 id={id + '-700'} depth={depth + 1} onSelect={onSelect} />
        <Component701 id={id + '-701'} depth={depth + 1} onSelect={onSelect} />
        <Component702 id={id + '-702'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
