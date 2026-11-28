import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component409 } from '../c4/c409';
import { Component410 } from '../c4/c410';
import { Component411 } from '../c4/c411';

interface Item136<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode136 { Compact, Expanded, Hidden }

export interface Component136Props extends BaseProps {
  label?: string;
  initialMode?: Mode136;
  children?: ReactNode;
}

function computeItems136(seed: number, size: number): Item136[] {
  const items: Item136[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 307) % 997 });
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

export function Component136({ id, depth, className, onSelect, label = 'Component 136', initialMode = Mode136.Compact }: Component136Props) {
  const [mode, setMode] = useState<Mode136>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems136(307, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode136.Compact ? Mode136.Expanded : Mode136.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode136.Hidden) return null;

  return (
    <section className={classNames('component-136', className, mode === Mode136.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode136.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component409 id={id + '-409'} depth={depth + 1} onSelect={onSelect} />
        <Component410 id={id + '-410'} depth={depth + 1} onSelect={onSelect} />
        <Component411 id={id + '-411'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
