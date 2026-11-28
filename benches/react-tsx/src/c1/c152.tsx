import { useState, useMemo, useCallback, type ReactNode } from 'react';
import { Status, classNames, assertNever, type BaseProps, type Maybe } from '../types';
import { Component457 } from '../c4/c457';
import { Component458 } from '../c4/c458';
import { Component459 } from '../c4/c459';

interface Item152<T extends object = Record<string, unknown>> {
  key: string;
  value: number;
  meta?: Maybe<T>;
}

enum Mode152 { Compact, Expanded, Hidden }

export interface Component152Props extends BaseProps {
  label?: string;
  initialMode?: Mode152;
  children?: ReactNode;
}

function computeItems152(seed: number, size: number): Item152[] {
  const items: Item152[] = [];
  for (let i = 0; i < size; i++) {
    items.push({ key: `item-${seed}-${i}`, value: (seed * 31 + i * 525) % 997 });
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

export function Component152({ id, depth, className, onSelect, label = 'Component 152', initialMode = Mode152.Compact }: Component152Props) {
  const [mode, setMode] = useState<Mode152>(initialMode);
  const [status, setStatus] = useState<Status>(Status.Idle);
  const items = useMemo(() => computeItems152(525, depth + 3), [depth]);
  const total = useMemo(() => items.reduce((sum, item) => sum + item.value, 0), [items]);

  const toggle = useCallback(() => {
    setMode((m) => (m === Mode152.Compact ? Mode152.Expanded : Mode152.Compact));
    setStatus(Status.Ready);
    onSelect?.(id);
  }, [id, onSelect]);

  if (mode === Mode152.Hidden) return null;

  return (
    <section className={classNames('component-152', className, mode === Mode152.Expanded && 'expanded')} data-depth={depth}>
      <header onClick={toggle}>
        <h3>{label}</h3>
        <span className="status">{statusLabel(status)} · {total}</span>
      </header>
      {mode === Mode152.Expanded && (
        <ul>
          {items.map((item) => (
            <li key={item.key}>{item.key}: {item.value.toFixed(2)}</li>
          ))}
        </ul>
      )}
      <div className="children">
        <Component457 id={id + '-457'} depth={depth + 1} onSelect={onSelect} />
        <Component458 id={id + '-458'} depth={depth + 1} onSelect={onSelect} />
        <Component459 id={id + '-459'} depth={depth + 1} onSelect={onSelect} />
      </div>
    </section>
  );
}
